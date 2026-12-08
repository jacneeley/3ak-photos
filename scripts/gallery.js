const gallery = document.getElementById("photo-gallery");
const photos = [];

async function fetchImages(photos) {
    await fetch("/data/images.json")
        .then(response => {
            if (!response.ok) {
                throw new Error(response.json() + "\nfailed to get images...");
            }
            return response.json();
        })
        .then(
            data => {
                // console.log(data['result']['images'])
                // [0]['variants'][0]
                img_obj = data['result']['images']
                for (let i = 0; i < img_obj.length; i++) {
                    img_url = img_obj[i]['variants'][0];
                    photos.push(img_url);
                    // console.log(photos);
                }

            })
        .catch(error => console.error(error));
    displayImages(photos[0], photos.length)
}

function renderSlides() {
    let img_slides = "";
    img_slides = `
        <div id="slides">
            <div id="img">
                loading images...
            </div>
            <div id="controls">
                <div>
                    <span id="prev">prev</span>
                    <span id="next">next</span>
                    <span id="counter"></span>
                </div>
                <div>
                <span id="grid">grid</span>
                </div>
            </div>
        </div>
    `;

    gallery.innerHTML = img_slides;
}

function displayImages(photo, length) {
    document.getElementById("img").innerHTML = `
        <a id="photo-link" href='${photo}' target='_blank'>
            <img id="photo" src='${photo}' style='max-width: 50%; height:auto' loading='lazy'/>
        </a>
    `;

    document.getElementById("counter").innerText = `1 of ${length}`;
}

function displayGrid(photos) {
    let imgs = '';

    for (let i = 0; i < photos.length; i++) {
        photo = photos[i];
        let img_tag = `
            <a href='${photo}' target='_blank'>
                <img src='${photo}' style='width: 32%; height:auto' loading='lazy'/>
            </a>
        `;
        imgs += img_tag;
    }

    gallery.innerHTML = imgs;

}

renderSlides();

fetchImages(photos);

let count = 0;

const next = document.getElementById("next").addEventListener("click", () => {
    if (count + 1 < photos.length) {
        count++;

        let photo = photos[count];
        document.getElementById("photo-link").href = photo;
        document.getElementById("photo").src = photo;

        document.getElementById("counter").innerHTML = `${count + 1} of ${photos.length}`;
    }
})

const prev = document.getElementById("prev").addEventListener("click", () => {
    if (count > 0) {
        count--;

        let photo = photos[count];
        document.getElementById("photo-link").href = photo;
        document.getElementById("photo").src = photo;

        document.getElementById("counter").innerHTML = `${count + 1} of ${photos.length}`;
    }
});

grid_btn = document.getElementById("grid")
const view = grid.addEventListener("click", () => {
    if (grid.innerText === "grid") {
        displayGrid(photos);
    }
});
