from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI()

# Permitir requests desde cualquier origen (para que el frontend pueda llamar al backend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/hello")
def read_hello():
    # Obtener el nombre del contenedor (hostname)
    hostname = os.gethostname()
    return {
        "message": "Hola desde FastAPI!",
        "hostname": hostname
    }
