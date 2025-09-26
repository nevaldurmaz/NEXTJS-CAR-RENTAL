module.exports = {

"[project]/.next-internal/server/app/api/(endpoints)/cars/route/actions.js [app-rsc] (server actions loader, ecmascript)": (function(__turbopack_context__) {

var { g: global, d: __dirname, m: module, e: exports } = __turbopack_context__;
{
}}),
"[externals]/next/dist/compiled/next-server/app-route.runtime.dev.js [external] (next/dist/compiled/next-server/app-route.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { g: global, d: __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)": (function(__turbopack_context__) {

var { g: global, d: __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/next-server/app-page.runtime.dev.js [external] (next/dist/compiled/next-server/app-page.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { g: global, d: __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, d: __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, d: __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { g: global, d: __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/mongoose [external] (mongoose, cjs)": (function(__turbopack_context__) {

var { g: global, d: __dirname, m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("mongoose", () => require("mongoose"));

module.exports = mod;
}}),
"[project]/src/app/api/utils/connectMongo.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, d: __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
;
const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
    throw new Error("Please define the MONGO_URI environment variable inside .env.local");
}
let cached = global.mongoose;
if (!cached) {
    cached = global.mongoose = {
        conn: null,
        promise: null
    };
}
async function connectMongo() {
    if (cached.conn) {
        return cached.conn;
    }
    if (!cached.promise) {
        const opts = {
            bufferCommands: false
        };
        cached.promise = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].connect(MONGO_URI, opts).then((mongoose)=>{
            return mongoose;
        });
    }
    cached.conn = await cached.promise;
    return cached.conn;
}
const __TURBOPACK__default__export__ = connectMongo;
}}),
"[project]/src/app/api/models/Car.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, d: __dirname } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs)");
;
const carSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["Schema"]({
    make: {
        type: String,
        required: [
            true,
            "make değeri zorunludur"
        ]
    },
    model: {
        type: String,
        required: [
            true,
            "model değeri zorunludur"
        ]
    },
    year: {
        type: Number,
        required: [
            true,
            "year değeri zorunludur"
        ]
    },
    price: {
        type: Number,
        required: [
            true,
            "price değeri zorunludur"
        ]
    },
    color: {
        type: String,
        required: [
            true,
            "color değeri zorunludur"
        ]
    },
    mileage: {
        type: Number,
        required: [
            true,
            "mileage değeri zorunludur"
        ]
    },
    fuelType: {
        type: String,
        required: [
            true,
            "fuelType değeri zorunludur"
        ],
        enum: [
            "Gas",
            "Diesel",
            "Electric",
            "Hybrid"
        ]
    },
    transmission: {
        type: String,
        required: [
            true,
            "transmission değeri zorunludur"
        ],
        enum: [
            "Automatic",
            "Manual"
        ]
    },
    drive: {
        type: String,
        required: [
            true,
            "drive değeri zorunludur"
        ],
        enum: [
            "fwd",
            "rwd",
            "awd",
            "4fwd"
        ]
    },
    type: {
        type: String,
        required: [
            true,
            "type değeri zorunludur"
        ]
    },
    description: {
        type: String,
        required: [
            true,
            "description değeri zorunludur"
        ],
        maxLength: [
            300,
            "description 300 karakterden uzun olamaz"
        ]
    },
    capacity: {
        type: Number,
        required: [
            true,
            "capacity değeri zorunludur"
        ]
    },
    gasoline: {
        type: Number
    }
});
// Her importta yeniden model oluşturmasını önlemek için önce mevcut modellerin arasında Car model var mı kontrol ediyoruz varsa onu export ediyoruz yoksa yenisini oluşturup export ediyoruz
const Car = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].models?.Car || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$29$__["default"].model("Car", carSchema);
const __TURBOPACK__default__export__ = Car;
}}),
"[project]/src/app/api/(endpoints)/cars/route.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, d: __dirname } = __turbopack_context__;
{
// app/api/cars/route.ts
__turbopack_context__.s({
    "GET": (()=>GET)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$api$2f$utils$2f$connectMongo$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/api/utils/connectMongo.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$api$2f$models$2f$Car$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/api/models/Car.ts [app-route] (ecmascript)");
;
;
;
async function GET(req) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$api$2f$utils$2f$connectMongo$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
        const url = new URL(req.url);
        const search = url.searchParams.get("search") || "";
        console.log("🔵 API ROUTE - Gelen search:", search);
        console.log("🔵 API ROUTE - Tam URL:", req.url);
        let filter = {};
        if (search && search.trim() !== "") {
            filter = {
                $or: [
                    {
                        make: {
                            $regex: search,
                            $options: "i"
                        }
                    },
                    {
                        model: {
                            $regex: search,
                            $options: "i"
                        }
                    }
                ]
            };
        }
        console.log("🟡 API ROUTE - Filter:", JSON.stringify(filter));
        const cars = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$api$2f$models$2f$Car$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].find(filter);
        console.log("🟢 API ROUTE - Bulunan araç sayısı:", cars.length);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            cars
        }, {
            status: 200
        });
    } catch (error) {
        console.error("🔴 API ROUTE - Hata:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: "Araç verileri alınamadı"
        }, {
            status: 500
        });
    }
}
}}),

};

//# sourceMappingURL=%5Broot%20of%20the%20server%5D__590fd311._.js.map