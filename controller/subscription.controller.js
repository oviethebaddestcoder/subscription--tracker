import Subscription from '../models/subscription.model.js';
import {workflowClient} from '../config/upstash.js';  

export const createSubscription = async (req, res, next) => {
    try {
        const { body, user } = req;
        const subscriptionData = { ...body, userId: user._id };

        const subscription = await Subscription.create(subscriptionData);

        await workflowClient.trigger({url,body,headers, workflowRunId, retries}{
        url:`${SERVER_URL}/api/v1/workflows/subscription/reminder`,
        body: {subscriptionId: subscription._id},
        headers: {
            'content-type': 'application/json',
        },
        retries: 0,
        });
        return res.status(201).json({ success: true, data: subscription });
    } catch (error) {
        console.error('Error creating subscription:', error);
        return next(error);
    }
};

export const getUserSubscriptions = async (req, res, next) => {
try {
    //Check if user is the same as the one in the token
    if(req.user.Id !== req.params.Id) {
        return res.status(401).json({ message:'You are not the owner of this account' });
    }
    const data = await Subscription.find({ userId: req.params.Id });
    return res.status(200).json({ success: true, data: data });
    
} catch (error) {
    error.statusCode = 404;
    return next(error);
}






}