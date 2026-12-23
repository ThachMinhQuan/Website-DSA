// F1. Xếp hàng: danh sách liên kết đôi cài bằng mảng nxt/prv, nút 0 là lính canh (vừa là đầu vừa là cuối).
// Chuyển một người hay cho một người rời hàng chỉ đổi vài con trỏ: O(1) mỗi thao tác, không phải dời cả mảng.
#include <bits/stdc++.h>
using namespace std;

vector<int> nxt, prv;

void unlink(int v) {  // gỡ v ra khỏi hàng
    nxt[prv[v]] = nxt[v], prv[nxt[v]] = prv[v];                 // @go
}

void linkAfter(int x, int y) {  // chèn y ngay sau x
    nxt[y] = nxt[x], prv[y] = x, prv[nxt[x]] = y, nxt[x] = y;    // @chen
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("XEPHANG.INP", "r")) {
        freopen("XEPHANG.INP", "r", stdin);
        freopen("XEPHANG.OUT", "w", stdout);
    }
    // @file-io-end
    int n, q;
    cin >> n >> q;
    nxt.assign(n + 1, 0);
    prv.assign(n + 1, 0);
    // hàng ban đầu 1, 2, ..., n nối vòng qua lính canh 0
    for (int v = 0; v <= n; v++) nxt[v] = (v + 1) % (n + 1), prv[(v + 1) % (n + 1)] = v;
    int cnt = n;
    while (q--) {
        int type;
        cin >> type;
        if (type == 1) {
            int x, y;
            cin >> x >> y;
            unlink(y);
            linkAfter(x, y);
        } else {
            int x;
            cin >> x;
            unlink(x);
            cnt--;
        }
    }
    cout << cnt << '\n';                                         // @in-kq
    // đi theo nxt từ lính canh, gặp lại lính canh là hết hàng
    for (int v = nxt[0]; v != 0; v = nxt[v]) cout << v << (nxt[v] ? ' ' : '\n');  // @duyet
    return 0;
}
