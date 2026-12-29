class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let left = 0;
        let right = height.length - 1;
        let leftMax = 0;
        let rightMax = 0;
        let output = 0;
        while (left <= right) {
            if (leftMax > rightMax) {
                if(height[right]>rightMax){
                    rightMax = height[right];
                }
                output = output + rightMax - height[right];
                right--;
            } else {
                if(height[left]>leftMax){
                     leftMax = height[left];
                }
                output = output + leftMax - height[left];
                left++;
            }
        }
        return output;
    }
}
