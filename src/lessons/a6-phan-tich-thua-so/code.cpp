// A6. Phân tích thừa số nguyên tố bằng sàng ước nhỏ nhất (smallest prime factor, spf)
#include <bits/stdc++.h>
using namespace std;

vector<int> spf;                                 // spf[v] = ước nguyên tố nhỏ nhất của v

void buildSpf(int N) {
    spf.assign(N + 1, 0);
    for (int i = 2; i <= N; i++)                 // @vong-i
        if (spf[i] == 0) {                       // @la-nt
            spf[i] = i;                          // @gan-nt
            for (long long j = (long long)i * i; j <= N; j += i)  // @vong-j
                if (spf[j] == 0) spf[j] = i;     // @gan
        }
}

// Phân tích x thành các cặp (p, số mũ), p tăng dần.
vector<pair<int, int>> factorize(int x) {
    vector<pair<int, int>> res;
    while (x > 1) {                              // @pt-vong
        int p = spf[x];                          // @pt-tra
        int e = 0;
        while (x % p == 0) { x /= p; e++; }      // @pt-chia
        res.push_back({p, e});                   // @pt-ghi
    }
    return res;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("PHANTICH.INP", "r")) {
        freopen("PHANTICH.INP", "r", stdin);
        freopen("PHANTICH.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    vector<int> xs(q);
    for (int& x : xs) cin >> x;
    buildSpf(*max_element(xs.begin(), xs.end()));  // @main-sang
    for (int x : xs) {
        auto f = factorize(x);                   // @main-pt
        for (size_t k = 0; k < f.size(); k++) {
            if (k) cout << " * ";
            cout << f[k].first;
            if (f[k].second > 1) cout << '^' << f[k].second;
        }
        cout << '\n';
    }
    return 0;
}
