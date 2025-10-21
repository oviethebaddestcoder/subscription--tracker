import { createRequire } from 'module';
const { serve } = createRequire(import.meta.url)('@upstash/workflow/express');
import Subscription from '../models/subscription.model.js';
import dayjs from 'dayjs';



const REMINDERS = [7, 5 , 2 ,1]


export const sendReminders = serve(async (context) => {

    const { subscriptionId } = context.requestPayload;
    const subscription = await fetchSubscription(context,subscriptionId);

    if (!subscription || subscription.status !== 'active' ) return;

    const renewalDate = dayjs(subscription.renewalDate);

    if(renewalDate.isBefore(dayjs())) {
        console.log(`Renewal date has passed for subscription ${subscriptionId}. Stopping workflow`)
        return;
    }

    for (const days of REMINDERS) {
        const reminderDate = renewalDate.subtract(days, 'day');

        if(reminderDate.isAfter(dayjs())){
            // schedule reminder
            await sleepUntilReminder(context, `${days} days before`, reminderDate);
        }

        await triggerReminder(context, `${days} days Before`, days);
  
    }


});


    const fetchSubscription = async (context,subscriptionId) => {
        return await context('get subscription', () =>{
            return Subscription.findById(subscriptionId).populate('user','name email')
        })
    }


    const sleepUntilReminder = async (context, label, date) => {
        console.log(`Sleeping until ${label} reminder at ${date}`);
        await context.sleepUntil( label,date.toDate());

    }

    const triggerReminder = async (context, label, days) => {
        return await context.run(label, () => {
            console.log(`Triggering ${label} reminder`);

        })
    }