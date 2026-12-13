const doc = document.documentElement
export async function checkFullscreen(element){
    if(window.innerWidth < window.innerHeight){
        const acceptBtn = document.getElementById("accept")
        const refuseBtn = document.getElementById("refuse")
        const notification = document.getElementById("notification")
        notification.style.display = "flex"
        acceptBtn.addEventListener("click", ()=>{
            element.requestFullscreen()
            screen.orientation.lock('landscape')
            notification.style.display = "none"
        })
        refuseBtn.addEventListener("click", ()=>{
            notification.style.display = "none"
        })
    }
}