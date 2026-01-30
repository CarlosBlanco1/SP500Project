FROM python:3.12-slim

COPY . .

COPY ./SP500Model.pkl /app/

RUN pip install --no-cache-dir -r dependencies.txt

CMD ["uvicorn", "main:app", "--host", "0.0.0.0","--reload"]
