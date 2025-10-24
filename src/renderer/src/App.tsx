import { Component, createSignal, lazy } from 'solid-js'
import Frame from '@renderer/components/TabFrame'

const App: Component = () => {
  const [tabIndex, setTabIndex] = createSignal<number>(0);
  const Tabs = [
   {name: "Launch", component:  lazy(()=>import("./components/LaunchConfig"))},
    {name: "NBT Explorer", component: lazy(()=>import("./components/NBT"))}
  ]

  return (
    <>
      <Frame TabIndexAccessor={tabIndex} TabIndexSetter={setTabIndex} Tabs={Tabs}></Frame>

    </>
  )
}

export default App
