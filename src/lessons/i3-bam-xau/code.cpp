// I3. So đoạn: trả lời q câu hỏi "đoạn s[l1..r1] có giống hệt đoạn s[l2..r2] không?".
// Băm đa thức: h[i] = mã của i ký tự đầu, coi xâu là một số viết trong hệ cơ số B, lấy dư cho M.
// Mã một đoạn tính O(1) từ hai mã tiền tố: h[r] − h[l] · B^(r−l). Dùng hai mô-đun để xác suất
// hai đoạn khác nhau trùng mã (va chạm) gần như bằng 0. Tổng O(n + q).
#include <bits/stdc++.h>
using namespace std;

const long long M1 = 1000000007, M2 = 998244353, B = 131;
vector<long long> h1, h2, p1, p2;

// mã của đoạn [l, r) (chỉ số từ 0, không lấy r)
long long getHash(const vector<long long>& h, const vector<long long>& p, long long M, int l, int r) {
    return ((h[r] - h[l] * p[r - l]) % M + M) % M;     // @doan
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("SOSANH.INP", "r")) {
        freopen("SOSANH.INP", "r", stdin);
        freopen("SOSANH.OUT", "w", stdout);
    }
    // @file-io-end
    string s;
    int q;
    cin >> s >> q;
    int n = s.size();
    h1.assign(n + 1, 0); h2.assign(n + 1, 0);
    p1.assign(n + 1, 1); p2.assign(n + 1, 1);
    for (int i = 0; i < n; i++) {
        long long c = s[i] - 'a' + 1;                  // mã ký tự từ 1, không dùng 0
        p1[i + 1] = p1[i] * B % M1;
        p2[i + 1] = p2[i] * B % M2;
        h1[i + 1] = (h1[i] * B + c) % M1;              // @tien-to
        h2[i + 1] = (h2[i] * B + c) % M2;
    }
    while (q--) {
        int l1, r1, l2, r2;
        cin >> l1 >> r1 >> l2 >> r2;
        bool same = false;
        if (r1 - l1 == r2 - l2) {                      // @so
            same = getHash(h1, p1, M1, l1 - 1, r1) == getHash(h1, p1, M1, l2 - 1, r2)
                && getHash(h2, p2, M2, l1 - 1, r1) == getHash(h2, p2, M2, l2 - 1, r2);
        }
        cout << (same ? "YES" : "NO") << '\n';        // @in
    }
    return 0;
}
