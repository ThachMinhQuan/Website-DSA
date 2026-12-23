# C1. Đệ quy: n! mod 10^9+7, Fibonacci có nhớ, và số lời gọi nếu tính Fibonacci đệ quy thường
import os
import sys

MOD = 1000000007


def fact(n):
    if n == 0:
        return 1  # @gt-co-so
    return n * fact(n - 1) % MOD  # @gt-goi


memo = {}


def fib(n):
    if n <= 1:
        return n  # @fib-co-so
    if n in memo:
        return memo[n]  # @fib-nho
    memo[n] = fib(n - 1) + fib(n - 2)  # @fib-goi
    return memo[n]


def main():
    # @file-io-begin
    if os.path.exists("DEQUY.INP"):
        sys.stdin = open("DEQUY.INP", "r")
        sys.stdout = open("DEQUY.OUT", "w")
    # @file-io-end
    n = int(sys.stdin.readline())
    print(fact(n), fib(n), 2 * fib(n + 1) - 1, sep="\n")  # @in-kq


main()
