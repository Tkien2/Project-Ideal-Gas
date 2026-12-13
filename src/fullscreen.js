const doc = document.documentElement
export async function checkFullscreen(element){
    if(window.innerWidth < window.innerHeight){
        if(confirm("Màn hình hiện tại có thể không phù hợp với tỉ lệ màn hình của game. Xác nhận chuyển sang chế độ toàn màn hình?")){
            element.requestFullscreen()
        }
}
}