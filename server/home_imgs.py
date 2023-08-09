from flask import Blueprint, render_template
import server.config
from server.config import db

blueprint_home = Blueprint("blueprint_home", __name__, static_folder="static", static_url_path='/static/' ,template_folder="templates")

@blueprint_home.route("/home")
@blueprint_home.route("/")
def home_page_imgs():
    return render_template("home.html",data =db)