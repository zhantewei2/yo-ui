import {type Ref} from "vue";

export type ObserverItem={
  el:HTMLElement;
  entryOnce?: Ref<boolean>; //进入一次后触发,不置false
  entry?:Ref<boolean>; //每次进入都触发,false|true
  onEntryOnce?: ()=>void;
  onEntry?: (entry:boolean)=>void;

  firstVisible?: boolean; //外部不传，内部用
}

export class ElObservable {
  observable?:IntersectionObserver;

  watchList:ObserverItem[]=[];
  private options:IntersectionObserverInit;

  constructor(options:IntersectionObserverInit ) {
    this.options=options;
  }

  // 懒创建：SSR/Node 环境没有 IntersectionObserver，模块加载时不能直接 new
  private getObserver():IntersectionObserver{
    if(!this.observable){
      this.observable=new IntersectionObserver((entries)=>{
        entries.forEach((entry)=>{
          const observerItem= this.watchList.find(i=>i.el===entry.target);
          if(!observerItem) {
            this.catchErr(entry.target);
            return;
          }
          if(entry.isIntersecting){
            if(!observerItem.firstVisible){
              observerItem.firstVisible=true;
              if(observerItem.entryOnce) observerItem.entryOnce.value=true;
              if(observerItem.onEntryOnce) observerItem.onEntryOnce();
            }
            if(observerItem.entry) observerItem.entry.value=true;
            if(observerItem.onEntry) observerItem.onEntry(true);
          }else{
            if(observerItem.entry) observerItem.entry.value=false;
            if(observerItem.onEntry) observerItem.onEntry(false);
          }
        })
      },this.options)
    }
    return this.observable;
  }

  catchErr(el:Element){
    this.observable?.unobserve(el);
  }
  watch(item:ObserverItem){

    if(this.watchList.indexOf(item)<0){
      this.watchList.push(item);
      // console.log("item el:",item.el);
      this.getObserver().observe(item.el);
    }
  }
  unwatch(item:ObserverItem){
    this.observable?.unobserve(item.el);
    const index=this.watchList.findIndex(i=>i===item);
    if(index>=0) this.watchList.splice(index,1);
  }
  destroy(){
    this.observable?.disconnect();
  }
}

export const imgObservable=new ElObservable({
  threshold: 0.1
});