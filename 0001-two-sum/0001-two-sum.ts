function twoSum(nums: number[], target: number): number[] {

    const seen = new Map<number, number>();
    for(let i = 0; i< nums.length; i++){
        const complement = target - nums[i]

        //use .get() to retrieve value
        //use .keys() to retrieve key
        const complementIndex = seen.get(complement);
        //if complementIndex exist on saved list we found the solution
        if(complementIndex !== undefined){
            return [complementIndex, i]
        }

        //saved the current value and index
        seen.set(nums[i], i)
    }
    return [];
};