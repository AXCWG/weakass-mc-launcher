import { Accessor, For, JSX, Setter } from 'solid-js'
interface Prop{TabIndexAccessor:Accessor<number>, TabIndexSetter: Setter<number>, Tabs: {
    name: string;
    component: (() => Node | JSX.ArrayElement | string | number | boolean | null | undefined) & {
      preload: () => Promise<{ default: () => Node | JSX.ArrayElement | string | number | boolean | null | undefined }>
    }
  }[]}
const Frame = (props: Prop) => <>
  <div class={"h-[4rem] flex flex-col justify-end"}>
    <div class={" flex flex-row justify-center gap-4"}>
      <For each={props.Tabs}>
        {
          (item, index) =>
            <button classList={{["btn-ghost"]: props.TabIndexAccessor() != index()}} class={"btn border-b-0 rounded-b-none"} onclick={()=>{
              props.TabIndexSetter(index);
            }}>{item.name}</button>

        }
      </For>
    </div>
  </div>

  <div class={"h-[calc(100vh-4rem)] bg-base-200"}>
    {props.Tabs[props.TabIndexAccessor()].component()}

  </div>

</>
export default Frame;
