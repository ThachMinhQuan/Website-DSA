// A19. Tổng nhiều trò bốc sỏi: Grundy từng đống bằng mex, rồi XOR lại (định lý Sprague-Grundy)
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("BOCSOI.INP", "r")) {
        freopen("BOCSOI.INP", "r", stdin);
        freopen("BOCSOI.OUT", "w", stdout);
    }
    // @file-io-end
    int k;
    cin >> k;
    vector<int> S(k);
    for (int& s : S) cin >> s;
    int T;
    cin >> T;
    vector<vector<long long>> games(T);
    long long maxA = 0;
    for (auto& heaps : games) {
        int m;
        cin >> m;
        heaps.resize(m);
        for (long long& a : heaps) {
            cin >> a;
            maxA = max(maxA, a);
        }
    }
    // k = 0 là Nim thường (bốc bao nhiêu cũng được): Grundy của đống a chính là a.
    // k > 0: mỗi trạng thái có tối đa k nước đi nên Grundy không vượt quá k.
    vector<int> grundy;
    if (k > 0) {
        grundy.assign(maxA + 1, 0);
        vector<long long> seen(k + 2, -1);  // seen[v] == x: từ x đi tới được trạng thái có Grundy v
        for (long long x = 0; x <= maxA; x++) {                  // @g-dinh
            for (int s : S)
                if (s <= x) seen[grundy[x - s]] = x;             // @g-ke
            int m = 0;
            while (seen[m] == x) m++;                            // @g-mex
            grundy[x] = m;                                       // @g-gan
        }
    }
    for (auto& heaps : games) {
        long long X = 0;
        for (long long a : heaps) X ^= (k > 0 ? grundy[a] : a);  // @xor
        if (X != 0) cout << "AN " << X << '\n';                 // @in-kq
        else cout << "BINH 0\n";
    }
    return 0;
}
