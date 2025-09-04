from fastapi import FastAPI

app = FastAPI(title="vibe-voice backend")

@app.get("/")
def read_root():
    return {"message": "vibe-voice backend is up"}

@app.get("/healthz")
def health():
    return {"status": "ok"}
