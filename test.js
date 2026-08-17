const a=await fetch("https://llm-m22pdmcqhed8y1m7.cn-beijing.maas.aliyuncs.com/compatible-mode/v1/chat/completions",{
    method: "post",
    headers:{
        "Content-Type": "application/json",
        "Authorization": "Bearer sk-372b5ed8a6614dd5a3b5ec528f882d26"
    },
    body: JSON.stringify({
        "model": "qwen3.7-plus",
        "messages": [
            {
                "role": "system",
                "content": "You are a helpful assistant."
            },
            {
                "role": "user",
                "content": "你是谁？"
            }
        ]
    })
})

console.log("a",a);