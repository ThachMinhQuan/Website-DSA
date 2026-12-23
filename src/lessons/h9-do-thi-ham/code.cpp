// H9. Cổng trời: mỗi hòn đảo i có đúng một cổng dịch chuyển tới đảo f(i). Xuất phát từ mỗi đảo và đi mãi,
// đếm số đảo khác nhau được ghé (kể cả đảo xuất phát).
// Đồ thị hàm: mỗi đỉnh một cạnh ra, nên đi mãi sẽ rơi vào một chu trình. Đáp án = độ dài đuôi + độ dài chu trình.
// Đi từ đỉnh chưa xử lý, ghi đường đi; gặp lại đỉnh trên đường đang đi là thấy chu trình (đáp án = độ dài chu trình);
// gặp đỉnh đã có đáp án thì dừng. Lùi ngược đường đi: ans[x] = ans[f(x)] + 1. Mỗi đỉnh xử lý một lần: O(n).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CONGTROI.INP", "r")) {
        freopen("CONGTROI.INP", "r", stdin);
        freopen("CONGTROI.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    vector<int> f(n + 1);
    for (int i = 1; i <= n; i++) cin >> f[i];
    vector<int> ans(n + 1, 0), state(n + 1, 0);  // state: 0 chưa đi, 1 đang trên đường, 2 xong
    vector<int> idx(n + 1, 0);                    // vị trí trên đường đang đi
    for (int s = 1; s <= n; s++) {
        if (state[s]) continue;
        vector<int> path;
        int x = s;
        while (state[x] == 0) {
            state[x] = 1;
            idx[x] = path.size();
            path.push_back(x);                         // @di
            x = f[x];
        }
        int stop = path.size();
        if (state[x] == 1) {                           // @vong
            int len = path.size() - idx[x];
            for (int i = idx[x]; i < (int)path.size(); i++) {
                ans[path[i]] = len;                    // @gan-vong
                state[path[i]] = 2;
            }
            stop = idx[x];
        }
        for (int i = stop - 1; i >= 0; i--) {
            ans[path[i]] = ans[f[path[i]]] + 1;        // @lui
            state[path[i]] = 2;
        }
    }
    for (int i = 1; i <= n; i++) cout << ans[i] << (i < n ? ' ' : '\n');  // @in
    return 0;
}
