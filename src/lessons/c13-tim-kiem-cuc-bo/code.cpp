// C13. N quân hậu với n lớn bằng tìm kiếm cục bộ (leo đồi "ít xung đột nhất", min-conflicts)
// Bắt đầu từ một hoán vị ngẫu nhiên (mỗi hàng, mỗi cột một hậu). Lặp: chọn ngẫu nhiên một hậu đang bị
// tấn công, dời nó trong hàng của nó tới cột ít xung đột nhất (hòa thì chọn ngẫu nhiên). Bí quá thì làm lại.
#include <bits/stdc++.h>
using namespace std;

unsigned int seed = 2463534242u;
unsigned int rnd(unsigned int k) {  // xorshift32: số giả ngẫu nhiên trong [0, k)
    seed ^= seed << 13;
    seed ^= seed >> 17;
    seed ^= seed << 5;
    return seed % k;
}

int n;
vector<int> col, colCnt, d1, d2;  // col[r]: cột của hậu hàng r; đếm số hậu trên mỗi cột/đường chéo

void put(int r, int c, int v) { colCnt[c] += v, d1[r + c] += v, d2[r - c + n - 1] += v; }
int conflicts(int r, int c) { return colCnt[c] + d1[r + c] + d2[r - c + n - 1]; }  // số hậu ở (r, c) nhìn thấy, tính cả chính nó nếu có

void randomStart() {
    colCnt.assign(n, 0), d1.assign(2 * n, 0), d2.assign(2 * n, 0);
    iota(col.begin(), col.end(), 0);
    for (int i = n - 1; i > 0; i--) swap(col[i], col[rnd(i + 1)]);  // trộn Fisher–Yates
    for (int r = 0; r < n; r++) put(r, col[r], 1);                   // @khoi-tao
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HAUNGAU.INP", "r")) {
        freopen("HAUNGAU.INP", "r", stdin);
        freopen("HAUNGAU.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n;
    if (n == 2 || n == 3) {
        cout << -1 << '\n';
        return 0;
    }
    col.resize(n);
    randomStart();
    long long steps = 0;
    while (true) {
        vector<int> bad;  // các hàng có hậu bị tấn công
        for (int r = 0; r < n; r++)
            if (conflicts(r, col[r]) > 3) bad.push_back(r);
        if (bad.empty()) break;                                      // @xong
        if (++steps > 50LL * n + 100) {                              // mắc kẹt quá lâu: làm lại
            randomStart();                                           // @lam-lai
            steps = 0;
            continue;
        }
        int r = bad[rnd(bad.size())];                                // @chon-hau
        put(r, col[r], -1);  // nhấc hậu lên rồi tìm chỗ đặt tốt nhất trong hàng
        int best = INT_MAX, choice = col[r], ties = 0;
        for (int c = 0; c < n; c++) {
            int v = conflicts(r, c);
            if (v < best) best = v, choice = c, ties = 1;
            else if (v == best && rnd(++ties) == 0) choice = c;      // hòa: chọn đều ngẫu nhiên
        }
        col[r] = choice;
        put(r, choice, 1);                                           // @doi-cho
    }
    for (int r = 0; r < n; r++) cout << col[r] + 1 << (r + 1 < n ? ' ' : '\n');  // @in-kq
    return 0;
}
