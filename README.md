# CYBER GUARD X

Starter project for a bilingual digital-safety learning platform.

## Open the frontend
Open `frontend/index.html` in a browser, or from PowerShell at the project root run:

    start .\frontend\index.html

## Optional backend
From the project root:

    py -m venv .venv
    .venv\Scripts\Activate.ps1
    pip install -r backend\requirements.txt
    uvicorn backend.main:app --reload

Then visit `http://127.0.0.1:8000/api/health`.

## Important prototype limits
- CAMSHIELD currently provides operating-system privacy-setting guidance only. It does not read full camera usage history from Windows or Android.
- CYBER AI GUIDE currently uses simple local keyword-based sample guidance. It is not connected to a real AI model yet.
- Do not enter passwords, OTPs, or other private information.
