function maxArea(height: number[]): number {
    let left = 0;
    let right = height.length - 1;
    let maxArea = 0;

    while(left < right){
        let width = right - left;
        let currHeight = Math.min(height[left], height[right]);
        let currArea = width * currHeight;

        if(currArea > maxArea){
            maxArea = currArea;
        }
        if(height[left] < height[right]){
            left++
        }else{
            right--
        }
    }
    return maxArea;
};