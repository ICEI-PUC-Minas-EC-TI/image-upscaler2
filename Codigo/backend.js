const http = require("http");
require("dotenv").config();

const PORT = 3000;

const Replicate = require("replicate");
const OpenAI = require("openai");

const server = http.createServer(async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "http://localhost:5500");

    res.setHeader(
        "Access-Control-Allow-Methods",
        "GET, POST, OPTIONS"
    );

    res.setHeader(
        "Access-Control-Allow-Headers",
        "Content-Type, X-Replicate-Api-Key, X-OpenAI-Api-Key"
    );

    res.setHeader("Access-Control-Max-Age", "86400");

    if (req.method === "OPTIONS"){
        res.writeHead(204);
        return res.end();
    
    }

    if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, {
            "Content-Type": "application/json; charset=utf-8"
        });

        return res.end(JSON.stringify({
            message: "Image Upscaler - Backend funcionando!"
        }));
    }

    if (req.method === "POST" && req.url === "/api/upscale"){
        try{
            let body = "";

            for await (const chunk of req){
                body += chunk;

                if (body.length > 25 * 1024 * 1024){
                    res.writeHead(413);
                    return res.end(JSON.stringify({
                        error: "Imagem muito grande."
                    
                    }));
                }
            }

            const data = JSON.parse(body);

            const {
                image,
                target,
                enhance_details,
                enhance_realism
            } = data;

            if (typeof image !== "string" || !/^data:image\/(png|jpeg|webp);base64,/.test(image)){
                res.writeHead(400);
                return res.end(JSON.stringify({
                    error: "Imagem inválida."
                
                }));
            }

            console.log("Enviando imagem para a Replicate...");

            const requestedTarget = Number(target);

            if (!Number.isFinite(requestedTarget)) {
                res.writeHead(400);
                return res.end(JSON.stringify({
                    error: "Valor de target inválido."
                
                }));
            }

            const safeTarget = Math.max(1, Math.min(Math.round(requestedTarget), 8));

            console.log("Megapixels solicitados:", target);
            console.log("Megapixels enviados:", safeTarget);

            const replicateApiKey = req.headers["x-replicate-api-key"];

            if (typeof replicateApiKey !== "string" || !replicateApiKey.trim()) {
                res.writeHead(401, {
                    "Content-Type": "application/json"
                });

                return res.end(JSON.stringify({
                    success: false,
                    error: "Chave da Replicate não fornecida."
                }));
            }

            const replicate = new Replicate({
                auth: replicateApiKey
            });

            const output = await replicate.run("prunaai/p-image-upscale", {
                input: {
                    image: image,
                    upscale_mode: "target",
                    target: safeTarget,
                    enhance_details: Boolean(enhance_details),
                    enhance_realism: Boolean(enhance_realism)
                }
            });

            const result = Array.isArray(output) ? output[0] : output;

            const imageUrl = typeof result === "string" ? result : await result.url();

            res.writeHead(200, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                success: true,
                image: imageUrl
            }));
            
        } catch (error) {
            console.error("Erro no processamento:", error);

            res.writeHead(500, {
                "Content-Type": "application/json"
            
            });

            res.end(JSON.stringify({
                success: false,
                error: error.message
            
            }));
        }

        return;
    }

    if (req.method === "POST" && req.url === "/api/compare"){
        try{
            let body = "";

            for await (const chunk of req){
                body += chunk;

                if (body.length > 25 * 1024 * 1024){
                    res.writeHead(413);

                    return res.end(JSON.stringify({
                        error: "Imagens muito grandes."
                    }));

                }
            }

            const data = JSON.parse(body);
            const { originalImage, processedImage } = data;

            const isValidImage = (image) => {
                return (
                    typeof image === "string" &&
                    /^data:image\/(png|jpeg|webp);base64,/.test(image)
                );
            };

            if (!isValidImage(originalImage) || !isValidImage(processedImage)){
                res.writeHead(400, {
                    "Content-Type": "application/json"
                });

                return res.end(JSON.stringify({
                    success: false,
                    error: "Imagens inválidas."
                }));
            }

            const openaiApiKey = req.headers["x-openai-api-key"];

            if (typeof openaiApiKey !== "string" || !openaiApiKey.trim()) {
                res.writeHead(401, {
                    "Content-Type": "application/json"
                });

                return res.end(JSON.stringify({
                    success: false,
                    error: "Chave da OpenAI não fornecida."
                }));
            }

            const openai = new OpenAI({
                apiKey: openaiApiKey
            });

            const response = await openai.responses.create({
                model:"gpt-6-luna",
                input: [
                    {
                        role: "user",
                        content: [
                            {
                                type: "input_text",
                                text: `Compare estas duas imagens de um projeto de upscale.
                                
                                A primeira imagem é a original.
                                A segunda imagem é a processada.
                                
                                Análise:
                                1. Nitidez e definição.
                                2. Preservação de detalhes.
                                3. Ruídos e artefatos visuais.
                                4. Alterações de cores e iluminação.
                                5. Resultado geral do processamento.
                                
                                Seja objetivo e técnico.
                                Não considere o aumento de resolução,
                                isoladamente, como prova de melhoria.
                                Responda em português brasileiro.`
                            },
                            {
                                type: "input_image",
                                image_url: originalImage,
                                detail: "high"
                            },
                            {
                                type: "input_image",
                                image_url: processedImage,
                                detail: "high"
                            }
                        ]
                    }
                ]
            });

            res.writeHead(200, {
                "Content-Type": "application/json; charset=utf-8"
            });

            res.end(JSON.stringify({
                success: true,
                comparison: response.output_text
            }));
            
        } catch(error) {
            console.error("Erro na comparação:", error);

            res.writeHead(500, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                success: false,
                error: "Não foi possível comparar as imagens."
            }));
        }

        return;
    }

    res.writeHead(404, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
        error: "Rota não encontrada."
    }));
});


server.listen(PORT, () => {
    console.log(`Servidor iniciado em http://localhost:${PORT}`)
})