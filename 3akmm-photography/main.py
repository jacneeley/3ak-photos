from flask import Flask, render_template
from server.home_imgs import blueprint_home

app = Flask(__name__, static_folder="server/static/")
app.register_blueprint(blueprint_home , url_prefix="/home")
@app.route("/home")
@app.route("/")
def home_page():
    return "<h1>Launched Page</h1>"

if __name__ == "__main__":
    app.run(debug=True)