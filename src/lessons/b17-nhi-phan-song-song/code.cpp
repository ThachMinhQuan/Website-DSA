// B17. Tìm kiếm nhị phân song song: ngày sớm nhất mỗi cây nhận đủ nước
// Mỗi vòng, mọi cây cùng thu hẹp khoảng [lo, hi] một nửa bằng MỘT lần quét các ngày.
#include <bits/stdc++.h>
using namespace std;

int n, m;
vector<long long> fen;  // cây Fenwick trên mảng hiệu: cộng đoạn, hỏi một điểm (bài F13)

void addPoint(int i, long long v) { for (; i <= n + 1; i += i & -i) fen[i] += v; }
void addRange(int l, int r, long long v) { addPoint(l, v); addPoint(r + 1, -v); }
long long pointValue(int i) {
    long long s = 0;
    for (; i > 0; i -= i & -i) s += fen[i];
    return s;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TUOICAY.INP", "r")) {
        freopen("TUOICAY.INP", "r", stdin);
        freopen("TUOICAY.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n >> m;
    vector<long long> need(n + 1);
    for (int i = 1; i <= n; i++) cin >> need[i];
    vector<int> L(m + 1), R(m + 1);
    vector<long long> V(m + 1);
    for (int t = 1; t <= m; t++) cin >> L[t] >> R[t] >> V[t];
    // đáp án của cây i nằm trong [lo, hi]; hi = m + 1 nghĩa là "không bao giờ đủ"
    vector<int> lo(n + 1, 1), hi(n + 1, m + 1);
    vector<vector<int>> atDay(m + 2);
    bool changed = true;
    while (changed) {
        changed = false;
        for (int t = 1; t <= m; t++) atDay[t].clear();
        for (int i = 1; i <= n; i++)
            if (lo[i] < hi[i]) {
                atDay[(lo[i] + hi[i]) / 2].push_back(i);   // @chia-giua
                changed = true;
            }
        if (!changed) break;
        fen.assign(n + 2, 0);                              // @dat-lai
        for (int t = 1; t <= m; t++) {
            addRange(L[t], R[t], V[t]);                    // @tuoi
            for (int i : atDay[t]) {
                if (pointValue(i) >= need[i]) hi[i] = t;   // @dat
                else lo[i] = t + 1;                        // @khong-dat
            }
        }
    }
    for (int i = 1; i <= n; i++) cout << (lo[i] <= m ? lo[i] : -1) << (i == n ? '\n' : ' ');  // @in-kq
    return 0;
}
