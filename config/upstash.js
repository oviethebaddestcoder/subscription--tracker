import { Client as WorkflowClient } from '@upstash/workflow';
import { QSTASH_TOKEN, QSTASH_URL } from './env.js';

export const upstash = new WorkflowClient({ QSTASH_URL, QSTASH_TOKEN });

