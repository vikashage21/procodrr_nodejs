import { Worker } from 'worker_threads';

new Worker(new URL('./a.js', import.meta.url));
new Worker(new URL('./b.js', import.meta.url));
new Worker(new URL('./c.js', import.meta.url));
