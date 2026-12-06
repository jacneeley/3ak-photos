const gallery = document.getElementById("photo-gallery");

function shuffle(arr){
    for (let i = arr.length - 1; i > 0; i--){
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

async function displayImages() {
    const photos = [
        'R1019490.webp',
        'R1019489.webp',
        '000550290019.jpg',
        'R1019467-1.webp',
        'Color 2-24.jpg',
        'R1019558.webp',
        '000550280015.jpg',
        'R1019440.webp',
        'box.jpg',
        'R1019970.webp',
        'mgnacrrrta.webp',
        'castle_clouds.webp',
        'deer.jpg',
        '000707380002.jpg',
        'bone.jpg',
        '000003520008.jpg',
        'R1019351.webp',
        'track.jpg',
        'R1019560.webp',
        '000707380003.jpg',
        '000707380036.jpg',
        'freight.jpg',
        '000550280009.jpg',
        'cart.jpg',
        'R1019497.webp',
        'R1019504.webp',
        'tree.jpg',
        'Color 2-15.jpg',
        'R1019597.webp',
        'R1019506.webp', 'rock.png',
        'R1019943.webp',
        '000707350035.jpg',
        'couch.jpg',
        'R1019913.webp',
        'R1019338.webp',
        'skate.jpg',
        'Color 1-21.jpg'
    ];

    shuffle(photos);

    let imgs = '';

    photos.forEach(e => {
        let img_tag = `
            <a href='assets/${e}' target='_blank'>
                <img src='assets/gallery/${e}' style='width: ${randWidth()}%; height:auto'/>
            </a>
        `;
        imgs += img_tag;
    });

    gallery.innerHTML = imgs;

}

gallery.innerHTML = 'images loading...';
displayImages();