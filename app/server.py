import sys
import os
import json

sys.path.insert(0, os.path.dirname(__file__))

from flask import Flask, request, jsonify, send_from_directory
from prompts.templates import SYSTEM_PROMPT, RESEARCH_TEMPLATES
import anthropic

app = Flask(__name__, static_folder="public", static_url_path="")

client = anthropic.Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))
MODEL = "claude-sonnet-4-6"


def build_research_prompt(form):
    interviewee_type = form["interviewee_type"]
    template = RESEARCH_TEMPLATES[interviewee_type]
    name = form["name"]
    title = form["title"]
    company = form["company"]
    country = form["country"]
    publication = form["publication"]
    media_country = form["media_country"]

    topics_block = "\n".join(
        f"{i+1}. {topic}" for i, topic in enumerate(template["topics"])
    )

    prompt = f"""You are conducting Stage 1 structured research for the following interview.

INTERVIEWEE TYPE: {template['label']}
NAME: {name}
TITLE / POSITION: {title}
ORGANIZATION: {company}
COUNTRY IN FOCUS: {country}
PUBLICATION: {publication}
MEDIA PARTNER COUNTRY: {media_country}

Complete the following research template. For each numbered topic, provide factual, sourced research inputs. Include full source URLs after each fact. Write N/A if a piece of information cannot be verified. Do NOT write interview questions.

RESEARCH TEMPLATE:
{topics_block}

When you have completed all topics, end your response with exactly this line:
RESEARCH COMPLETE. READY FOR QUESTION DRAFTING."""

    return prompt


def build_questions_prompt(form, research_output):
    interviewee_type = form["interviewee_type"]
    template = RESEARCH_TEMPLATES[interviewee_type]
    name = form["name"]
    title = form["title"]
    company = form["company"]
    country = form["country"]
    publication = form["publication"]
    media_country = form["media_country"]

    focuses_block = "\n".join(
        f"{i+1}. Suggested focus: {focus}"
        .replace("[media country]", media_country)
        .replace("[country]", country)
        for i, focus in enumerate(template["q_focuses"])
    )

    num_questions = 8

    prompt = f"""PROCEED TO QUESTIONS

Using the research below, create {num_questions} interview questions.

PUBLICATION: {publication}
INTERVIEWEE: {name}, {title}, {company}
COUNTRY IN FOCUS: {country}
AUDIENCE: {media_country}

SUGGESTED QUESTION FOCUSES (follow in this exact order):
{focuses_block}

RESEARCH:
{research_output}

Output ONLY the {num_questions} questions. No explanations, no titles, no bullet points. Plain text, copy-paste ready."""

    return prompt


@app.route("/")
def index():
    return send_from_directory("public", "index.html")


@app.route("/generate", methods=["POST"])
def generate():
    data = request.get_json()

    required = ["name", "title", "company", "country", "publication", "media_country", "interviewee_type"]
    for field in required:
        if not data.get(field, "").strip():
            return jsonify({"error": f"Missing field: {field}"}), 400

    if data["interviewee_type"] not in RESEARCH_TEMPLATES:
        return jsonify({"error": "Invalid interviewee type"}), 400

    try:
        # Stage 1: Research
        research_prompt = build_research_prompt(data)
        research_response = client.messages.create(
            model=MODEL,
            max_tokens=4096,
            system=SYSTEM_PROMPT,
            messages=[{"role": "user", "content": research_prompt}],
        )
        research_output = research_response.content[0].text

        # Stage 2: Questions
        questions_prompt = build_questions_prompt(data, research_output)
        questions_response = client.messages.create(
            model=MODEL,
            max_tokens=2048,
            system=SYSTEM_PROMPT,
            messages=[
                {"role": "user", "content": research_prompt},
                {"role": "assistant", "content": research_output},
                {"role": "user", "content": questions_prompt},
            ],
        )
        questions_output = questions_response.content[0].text

        return jsonify({
            "research": research_output,
            "questions": questions_output,
        })

    except anthropic.AuthenticationError:
        return jsonify({"error": "Invalid API key. Set ANTHROPIC_API_KEY in your environment."}), 401
    except anthropic.APIError as e:
        return jsonify({"error": f"API error: {str(e)}"}), 502
    except Exception as e:
        return jsonify({"error": f"Unexpected error: {str(e)}"}), 500


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    app.run(debug=False, port=port)
