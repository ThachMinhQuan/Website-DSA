// L1. Kịp giờ: máy chấm làm khoảng 10^8 phép tính mỗi giây. Với mỗi truy vấn (n, T), xét lần lượt các lớp
// n!, 2^n, n^4, n^3, n^2, n*sqrt(n), n*log(n), n, sqrt(n), log(n) và in lớp đầu tiên có số phép tính ≤ T·10^8.
// sqrt(n) là phần nguyên căn bậc hai, log(n) là số chữ số nhị phân của n. n tới 10^18 nên mọi phép nhân
// đều kiểm tra trước bằng phép chia (x * k ≤ B tương đương x ≤ B / k), không bao giờ tràn long long.
#include <bits/stdc++.h>
using namespace std;

const char *NAMES[10] = {"n!", "2^n", "n^4", "n^3", "n^2", "n*sqrt(n)", "n*log(n)", "n", "sqrt(n)", "log(n)"};

long long isqrtLL(long long n) {
    long long s = sqrtl((long double)n);
    while (s * s > n) s--;
    while ((s + 1) * (s + 1) <= n) s++;
    return s;
}

bool powFits(long long n, int k, long long B) {   // n^k ≤ B ?
    long long x = 1;
    for (int t = 0; t < k; t++) {
        if (x > B / n) return false;
        x *= n;
    }
    return true;
}

bool fits(int c, long long n, long long B) {
    switch (c) {
    case 0: {                                      // n! : nhân dần, vượt B thì dừng ngay
        long long x = 1;
        for (long long k = 2; k <= n; k++) {
            if (x > B / k) return false;
            x *= k;
        }
        return true;
    }
    case 1: return n <= 62 && (1LL << n) <= B;
    case 2: return powFits(n, 4, B);
    case 3: return powFits(n, 3, B);
    case 4: return powFits(n, 2, B);
    case 5: return n <= B / isqrtLL(n);
    case 6: return n <= B / (64 - __builtin_clzll(n));
    case 7: return n <= B;
    case 8: return isqrtLL(n) <= B;
    default: return true;                          // log(n) ≤ 60 luôn kịp
    }
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("KIPGIO.INP", "r")) {
        freopen("KIPGIO.INP", "r", stdin);
        freopen("KIPGIO.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        long long n, T;
        cin >> n >> T;
        long long B = T * 100000000LL;             // @ngan-sach
        int c = 0;
        while (!fits(c, n, B)) c++;                // @thu
        cout << NAMES[c] << '\n';                  // @chon
    }
    return 0;                                      // @in
}
