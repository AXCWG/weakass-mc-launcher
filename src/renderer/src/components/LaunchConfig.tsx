import { createEffect, createSignal } from 'solid-js'

const Tab1 = ()=>{
  let refLeft: HTMLDivElement | undefined;
  let refRight: HTMLDivElement | undefined;
  const [dragging, setDragging] = createSignal<boolean>(false);
  const [mouseInfo, setMouseInfo] = createSignal<{
    x: number, y: number
  }>({
    x: 0, y: 0
  })
  document.onmousemove = (e)=>{
    setMouseInfo({
      x: e.clientX,
      y: e.clientY
    })
  }
  createEffect(()=>{
    if(dragging()){
      console.log(mouseInfo())
    }
  })
  return <div class={"p-10 h-full"}>
    <div class={"flex flex-row h-full gap-1"}>
      <div class={"h-full  rounded-xl p-2 bg-base-100 grow-1 max-w-100"} ref={refLeft}>a</div>
      <div class={"h-full flex flex-col w-2"} onmousedown={(e)=>{
        console.log("Mouse down. ", e.clientX)
        setDragging(true);
      }} onmouseup={(e)=>{
        console.log("Mouse up.", e.clientX)
        setDragging(false);
      }}>
        <div class={"grow-1"}></div>
        <div class={"bg-base-300 h-10 rounded-xl"} ></div>
        <div class={"grow-1"}></div>
      </div>
      <div class={"h-full  rounded-xl p-2 bg-base-100 grow-1"} ref={refRight}>b</div>
    </div>
  </div>
}

export default Tab1;
