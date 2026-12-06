from fastapi import FastAPI

app = FastAPI(title="CYBER GUARD X API", version="0.1.0")

@app.get("/")
def root():
    return {"name": "CYBER GUARD X", "status": "prototype"}

@app.get("/api/health")
def health():
    return {"status": "online", "message": "Backend starter is running"}
