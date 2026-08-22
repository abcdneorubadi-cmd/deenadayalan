from Flask import Flask, request, render_template # pyright: ignore[reportMissingImports]

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/submit', methods=['POST'])
def submit():
    name = request.form['name']
    email = request.form['email']
    message = request.form['message']
    print(f"Message from {name} ({email}): {message}")
    return "Thanks for reaching out!"

if __name__ == '__main__':
    app.run(debug=True)
