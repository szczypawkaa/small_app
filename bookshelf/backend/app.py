from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

books = []
next_id = 1


@app.route("/books", methods=["GET"])
def get_books():
    return jsonify(books)


@app.route("/add", methods=["POST"])
def add_book():
    global next_id
    data = request.get_json()
    data["id"] = next_id
    next_id += 1
    books.append(data)
    return jsonify(data), 201


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
