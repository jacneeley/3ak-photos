//check if browser supports webp
export default function support_webp(){
    let el = document.createElement('canvas');

    if(!!(el.getContext && el.getContext('2d'))){
        return el.toDataURL('image/webp').indexOf('data:image/webp') == 0;
    }

    return false;
}