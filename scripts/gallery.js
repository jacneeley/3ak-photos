const gallery = document.getElementById("photo-gallery");

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * i);
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

function randWidth() {
    const w = Math.floor(Math.random() * 32);
    console.log(w);
    if (w <= 25) { return 32; }

    return w;

}

async function displayImages(env) {
    const photos = [];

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
                }

            })
        .catch(error => console.error(error));

    shuffle(photos);

    let imgs = '';

    for (let i = 0; i < photos.length; i++) {
        photo = photos[i];
        let img_tag = `
            <a href='${photo}' target='_blank'>
                <img src='${photo}' style='width: ${randWidth()}%; height:auto'/>
            </a>
        `;
        imgs += img_tag;
    }

    gallery.innerHTML = imgs;

}

gallery.innerHTML = 'images loading...';
displayImages("prod");