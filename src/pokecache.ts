export type CacheEntry<T> ={
   createdAt: number;
   val: T;
};

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  add<T>(key:string,val:T):void{
     this.#cache.set(key,{createdAt:Date.now(),val});
}
  get<T>(key:string):T|undefined{
      const entry=this.#cache.get(key);
      return entry?entry.val:undefined;
}
   #reapIntervalId:NodeJS.Timeout|undefined=undefined;
   #interval:number;
   #reap():void{
      const toDelete: string[] = []; 
      this.#cache.forEach((entry,key)=>{
      if(Date.now()-entry.createdAt>this.#interval) 
	 toDelete.push(key);           
});
      toDelete.forEach(key=>this.#cache.delete(key));
}
    #startReapLoop():void{
       this.#reapIntervalId=setInterval(()=>this.#reap(),this.#interval);
}
    constructor(intervalValue:number=60000){
	this.#interval=intervalValue;
	this.#startReapLoop();
}
    stopReapLoop():void{
	clearInterval(this.#reapIntervalId);
	this.#reapIntervalId=undefined;
}
}










