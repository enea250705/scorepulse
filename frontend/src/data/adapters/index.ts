import { MockAdapter } from './MockAdapter';
import { setDataAdapter } from './DataAdapter';

// Initialize with MockAdapter
const mockAdapter = new MockAdapter();
setDataAdapter(mockAdapter);

// Export the adapter setup for easy swapping later
export { mockAdapter };
export * from './DataAdapter';