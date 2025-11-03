// Global k6 types for performance testing
declare module 'k6' {
  /**
   * Check function to validate response expectations
   * @param input The input to test
   * @param expectations An object with descriptive keys and boolean-returning functions as values
   */
  export function check(input: any, expectations: { [key: string]: (value: any) => boolean }): boolean;

  /**
   * Sleep function to pause execution
   * @param duration Duration to sleep in seconds
   */
  export function sleep(duration: number): void;
}

declare module 'k6/http' {
  interface Response {
    /** HTTP status code */
    status: number;
    /** Response body as string */
    body: string;
    /** Timing information */
    timings: {
      /** Total duration in milliseconds */
      duration: number;
    };
  }
  
  interface Params {
    headers?: { [key: string]: string };
    cookies?: { [key: string]: string };
  }
  
  /**
   * HTTP POST request
   * @param url The URL to send the request to
   * @param body Request body
   * @param params Additional parameters
   */
  export function post(url: string, body?: string | null, params?: Params): Response;
  
  /**
   * HTTP GET request
   * @param url The URL to send the request to
   * @param params Additional parameters
   */
  export function get(url: string, params?: Params): Response;
}

// Global variables provided by k6 runtime
declare const __ENV: { [key: string]: string };
declare const __VU: number;
declare const __ITER: number;