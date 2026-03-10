const pool = require("../db/connection");
const { mapOrderRequest } = require("../services/orderMapper");

async function createOrder(req, res) {
    try {

        const mapped = mapOrderRequest(req.body);
        
        await pool.query(
            
            `INSERT INTO "Order"("orderId","value","creationDate")
             VALUES($1,$2,$3)`,
            [mapped.orderId, mapped.value, mapped.creationDate]
        );

        for (const item of mapped.items) {

            await pool.query(
                `INSERT INTO "Items"("orderId","productId","quantity","price")
                 VALUES($1,$2,$3,$4)`,
                [mapped.orderId, item.productId, item.quantity, item.price]
            );

        }

        return res.status(201).json({
            message: "Order created successfully"
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            error: "Error creating order"
        });

    }
}

async function getOrder(req, res) {

    try {

        const orderId = req.params.id;

        const order = await pool.query(
            `SELECT * FROM "Order" WHERE "orderId"=$1`,
            [orderId]
        );

        if (order.rows.length === 0)
            return res.status(404).json({ error: "Order not found" });

        const items = await pool.query(
            `SELECT "productId","quantity","price" FROM Items WHERE "orderId"=$1`,
            [orderId]
        );

        return res.json({
            ...order.rows[0],
            items: items.rows
        });

    } catch (error) {

        return res.status(500).json({
            error: "Error retrieving order"
        });

    }
}

async function listOrders(req, res) {

    try {

        const result = await pool.query(`SELECT * FROM "Order"`);

        return res.json(result.rows);

    } catch (error) {

        return res.status(500).json({
            error: "Error listing orders"
        });

    }
}

async function updateOrder(req, res) {

    try {

        const orderId = req.params.id;
        const mapped = mapOrderRequest(req.body);

        await pool.query(
            `UPDATE "Order"
             SET "value"=$1, "creationDate"=$2
             WHERE "orderId"=$3`,
            [mapped.value, mapped.creationDate, orderId]
        );

        await pool.query(
            `DELETE FROM Items WHERE "orderId"=$1`,
            [orderId]
        );

        for (const item of mapped.items) {

            await pool.query(
                `INSERT INTO Items("orderId","productId","quantity","price")
                 VALUES($1,$2,$3,$4)`,
                [orderId, item.productId, item.quantity, item.price]
            );

        }

        return res.json({
            message: "Order updated"
        });

    } catch (error) {

        return res.status(500).json({
            error: "Error updating order"
        });

    }
}

async function deleteOrder(req, res) {

    try {

        const orderId = req.params.id;

        await pool.query(
            `DELETE FROM "Order" WHERE "orderId"=$1`,
            [orderId]
        );

        return res.json({
            message: "Order deleted"
        });

    } catch (error) {

        return res.status(500).json({
            error: "Error deleting order"
        });

    }
}

module.exports = {
    createOrder,
    getOrder,
    listOrders,
    updateOrder,
    deleteOrder
};