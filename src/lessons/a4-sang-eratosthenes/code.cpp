// A4. Sàng Eratosthenes: đánh dấu mọi số nguyên tố <= n, rồi đếm cộng dồn để trả lời truy vấn
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("SANG.INP", "r")) {
        freopen("SANG.INP", "r", stdin);
        freopen("SANG.OUT", "w", stdout);
    }
    // @file-io-end
    int n, q;
    cin >> n >> q;
    // isPrime[v] = 1 nếu v chưa bị gạch. Dùng char thay vector<bool> cho nhanh.
    vector<char> isPrime(n + 1, 1);              // @khoi-tao
    isPrime[0] = 0;
    if (n >= 1) isPrime[1] = 0;
    for (int i = 2; (long long)i * i <= n; i++)  // @vong-i
        if (isPrime[i])                          // @la-nt
            for (int j = i * i; j <= n; j += i)  // @vong-j
                isPrime[j] = 0;                  // @gach
    // cnt[x] = số số nguyên tố <= x
    vector<int> cnt(n + 1, 0);
    for (int v = 1; v <= n; v++)
        cnt[v] = cnt[v - 1] + isPrime[v];        // @dem
    while (q--) {
        int x;
        cin >> x;
        cout << cnt[x] << '\n';                  // @tra-loi
    }
    return 0;
}
