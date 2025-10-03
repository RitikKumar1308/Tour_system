class ApiFeatures{
    constructor(query,querystr){
        this.query=query,
        this.querystr=querystr
    }
    filter(){
        let queryobj={...this.querystr};
        const excludeFields=['limit','sort','page','fields'];
        excludeFields.forEach((el)=> {delete queryobj[el]});
        //advance filtering
        let querystr=JSON.stringify(queryobj);
        queryobj=JSON.parse(querystr.replace(/\b gte|gt|lte|lt \b/g,match=>`$${match}`));
        this.query=this.query.find(queryobj);
        return this;

    }
    sort(){
        if(this.querystr.sort){
            let sortBy=this.querystr.sort.split(",").join(" ");
             this.query.sort(sortBy);  
        }
        else{
            this.query.sort("-createdAt");
        }
        return this
    }
    fields(){
        if(this.querystr.fields){
            let fields=this.querystr.fields.split(",").join(" ");
            this.query.select(fields);
        }else{
            this.query.select("-__v -createdAt");
        }
        return this;
    }
    pages(){
           const page=this.querystr.page*1||1;
        const limit=this.querystr.limit*1 ||100;
        const skip=(page-1)*limit;
       
           this.query.skip(skip).limit(limit);
            return this;  

    }
}
module.exports=ApiFeatures;