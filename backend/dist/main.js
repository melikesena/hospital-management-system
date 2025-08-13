"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({
        origin: 'http://localhost:3000',
    });
    await app.listen(process.env.PORT ?? 3001);
}
bootstrap().catch((err) => {
    console.error('Uygulama başlatılırken hata oluştu:', err);
    process.exit(1);
});
//# sourceMappingURL=main.js.map