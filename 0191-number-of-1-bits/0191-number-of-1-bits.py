class Solution(object):
    def hammingWeight(self, n):
        binary = ""
        count = 0
        num = n

        while num > 0:
            remainder = num % 2
            binary = str(remainder) + binary
            num = num // 2

        for i in binary:
            if i == '1':
                count += 1

        return count
