from google import genai
from dotenv import load_dotenv
import os
from pathlib import Path


env_path = Path(".") / ".env"

load_dotenv(dotenv_path=env_path)

print(os.getenv("GEMINI_API_KEY"))
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def get_ai_response(prompt: str):

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    return response.text