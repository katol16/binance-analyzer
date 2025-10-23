import { Router } from "express";

const router =  Router()

router.get("/:symbol", async (req, res) => {
    try {
        const { symbol } = req.params;
        // TODO: geter for data from binance
        // const data = await get
    } catch {

    }
})