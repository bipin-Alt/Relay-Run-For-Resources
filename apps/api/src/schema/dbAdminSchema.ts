export const addToolResourceSchema = {
    body:{
        type:"object",
        required:['name', 'description','quantity','status'],
        properties :{
            name:{type:"string"},
            description:{type:"string", minLength:1, maxLength:200},
            quantity:{type:"number"},
            status:{type:"string", enum:["ACTIVE", "MAINTENANCE", "RETIRED"]}
        },
        additionalProperties:false
    },
    response:{
        201:{
            type:"object",
            properties:{
                resource:{
                    type:"object",
                    properties:{
                        id:{type:'string'},
                        name:{type:'string'},
                        description:{type:'string'},
                    },
                },
                quantityAdded:{type:"number"}
            },
        },
    },
};
