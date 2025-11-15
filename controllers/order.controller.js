import orderModel from "../models/order.model.js";
import cart from "../models/cart.model.js";
export const placeOrder = async(req , res , next) => {
    try{
        const userId = req.user._id;
        const {cartItemId, address, paymentMethod} = req.body;
        if(!address || !cartItemId){
            res.status(400).json({
                success: false,
                message: "Address is required"
            })
        }

        const userCart = await cart.findOne({owner: userId});
        if(!userCart){
            res.status(404).json({
                success: false,
                message: "Cart not found"
            })
        }

        const item = await cart.findOne({_id: cartItemId , owner: userId});
        if(!item){
            res.status(404).json({
                success: false,
                message: "Cart item not found"
            })
        }

        const orderPrice = item.quantity * item.price;
        const newOrder = await orderModel.create({
            customer: userId,
            address: address,
            orderItems: [
                {
                productId: item.productId,
                quantity:  item.quantity,
                },
            ],
            paymentMethod: paymentMethod,
            orderPrice: orderPrice
        });

        res.status(200).json({
            success: true,
            message: "Order placed successfully",
            order: newOrder
        })

    } catch(error) {
        console.log(error);
        next(error);
    }
}

export const getAllOrders = async(req , res , next) => {
    try{
        const orders = await orderModel
        .find({ customer: req.user._id })
        .populate({ path: "orderItems.productId" , model: "Product"});
        res.status(200).json({
            success: true,
            message: "Orders fetched successfully",
            orders: orders
        })
    } catch(error){
        console.log(error);
        next(error);
    }
}

export const cancelOrder = async(req , res , next) => {

}

