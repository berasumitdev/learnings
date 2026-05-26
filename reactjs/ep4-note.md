inline css in jsx give in as js object

{{---js object---}}

pros-- functional component at the end of the day normal fn
props like passing arguments to a function 

passing dynamic data 
combine all props
it will send as object

{
    "resName": "kfc",
    "rating": "3.5"
}


we can destructure on the fly

childComp=({  prop1,prop2  })->{

}

-- what is config driven ui (big appliaction build)


-- whan we create large scale app we store all image in cludinary 


best practice always use map ,filter ,reduce funtional programming



 each child have a unique key property

-- alwasy make a habbit whn we use map then use key!!

 important  concepts of key

-- when there are componets in same level we have to give key

-- if there is no id new card come to insert, react will rerender all the card 

-- not optimized way (clean all card and re render it)


-- if we give key the it only rerender only specific compoenet

when ever we do loop / map always use key [never forget vvi]

-- big parformance hit
[note][vvi]
map(data,index)=>() can we use index? logically right but react officially say dont use index as key 

but why not recomanded??

https://legacy.reactjs.org/docs/lists-and-keys.html

unique id isthe best practice to use in key