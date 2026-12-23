// A10. Hàm phi Euler, số ước, tổng ước: tính từ dạng phân tích thừa số nguyên tố
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("SOUOC.INP", "r")) {
        freopen("SOUOC.INP", "r", stdin);
        freopen("SOUOC.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    while (q--) {
        long long n;
        cin >> n;
        // Bước 1: phân tích n = p1^e1 * p2^e2 * ... bằng thử chia (thử 2 rồi các số lẻ)
        vector<pair<long long, int>> f;
        long long x = n;
        for (long long d = 2; d * d <= x; d += (d == 2 ? 1 : 2)) {  // @tim-uoc
            if (x % d) continue;
            int e = 0;
            while (x % d == 0) { x /= d; e++; }  // @chia
            f.push_back({d, e});
        }
        if (x > 1) f.push_back({x, 1});          // @con-lai
        // Bước 2: áp công thức, mỗi thừa số đóng góp một nhân tử
        long long phi = n, cnt = 1, sum = 1;     // @cong-thuc
        for (auto [p, e] : f) {
            phi = phi / p * (p - 1);             // @f-phi
            cnt *= e + 1;                        // @f-dem
            long long term = 1, s = 1;           // s = 1 + p + p^2 + ... + p^e
            for (int k = 0; k < e; k++) { term *= p; s += term; }
            sum *= s;                            // @f-tong
        }
        cout << phi << ' ' << cnt << ' ' << sum << '\n';  // @in-kq
    }
    return 0;
}
