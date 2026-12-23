// A3. Kiểm tra số nguyên tố bằng cách thử chia đến căn n
#include <bits/stdc++.h>
using namespace std;

// Trả về ước nhỏ nhất lớn hơn 1 của n (n >= 2). n nguyên tố khi và chỉ khi kết quả bằng n.
long long smallestDivisor(long long n) {
    if (n % 2 == 0) return 2;                    // @chan
    for (long long d = 3; d * d <= n; d += 2)    // @vong
        if (n % d == 0)                          // @chia
            return d;                            // @tim-thay
    return n;                                    // @nguyen-to
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("NGUYENTO.INP", "r")) {
        freopen("NGUYENTO.INP", "r", stdin);
        freopen("NGUYENTO.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        long long n;                             // n <= 10^12 vượt int
        cin >> n;
        long long d = smallestDivisor(n);        // @main
        if (d == n) cout << "YES\n";
        else cout << "NO " << d << '\n';
    }
    return 0;
}
