// E1. Leo cầu thang: đếm số cách lên bậc n, mỗi bước leo a_1..a_k bậc. Lập bảng từ dưới lên.
#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CAUTHANG.INP", "r")) {
        freopen("CAUTHANG.INP", "r", stdin);
        freopen("CAUTHANG.OUT", "w", stdout);
    }
    // @file-io-end
    int n, k;
    cin >> n >> k;
    vector<int> a(k);
    for (int& s : a) cin >> s;

    // f[i] = số cách lên đúng bậc i. Bước cuối cùng dài s thì trước đó đang ở bậc i - s.
    vector<long long> f(n + 1, 0);
    f[0] = 1;  // đứng yên ở chân cầu thang: một cách                // @co-so
    for (int i = 1; i <= n; i++)
        for (int s : a)
            if (s <= i) f[i] = (f[i] + f[i - s]) % MOD;              // @cong
    cout << f[n] << '\n';                                            // @in-kq
    return 0;
}
