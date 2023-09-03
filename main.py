from flask import Flask, render_template, redirect , url_for
from server.home_imgs import blueprint_home

app = Flask(__name__, static_folder="server/static/" , template_folder="server/templates")
app.register_blueprint(blueprint_home , url_prefix="/home")
@app.route("/")
def home_page():
    return redirect(url_for("blueprint_home.home_page_imgs"))

if __name__ == "__main__":
    app.run(host="0.0.0.0",port=5000,debug=True)