export const addToolResourceSchema = {
    body:{
        type:"object",
        required:['name', 'description','quantity'],
        properties :{
            name:{type:"string"},
            description:{type:"string", minLength:1, maxLength:200},
            quantity:{type:"number"}
        },
        additionalProperties:false
    },
    response:{
        201:{
            type:"object",
            properties:{
                tool:{
                    type:"object",
                    properties:{
                        id:{type:'string'},
                        name:{type:'string'},
                        description:{type:'string'},
                        assetCode:{type:'string'},
                    },
                },
            },
        },
    },
};
