// I8. Từ khoá: đếm số lần mỗi từ khoá xuất hiện trong văn bản T (được chồng nhau).
// Đưa mọi từ khoá vào một trie. Liên kết lùi fail[u] chỉ tới nút ứng với hậu tố thật dài nhất
// của xâu(u) cũng có trong trie. Đi văn bản một lượt trên trie: thiếu cạnh thì lùi theo fail.
// cnt[u] = số lần dừng ở u; một lần dừng ở u cũng là một lần xuất hiện của mọi nút trên chuỗi fail,
// nên cộng dồn cnt từ nút sâu về fail theo thứ tự BFS ngược. Tổng O(L·26 + |T|), L = tổng độ dài từ khoá.
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TUKHOA.INP", "r")) {
        freopen("TUKHOA.INP", "r", stdin);
        freopen("TUKHOA.OUT", "w", stdout);
    }
    // @file-io-end
    int k;
    cin >> k;
    vector<array<int, 26>> ch(1);
    ch[0].fill(-1);
    vector<int> endNode(k);
    for (int p = 0; p < k; p++) {
        string w;
        cin >> w;
        int u = 0;
        for (char c : w) {
            int x = c - 'a';
            if (ch[u][x] == -1) {
                ch[u][x] = ch.size();                  // @chen
                ch.push_back({});
                ch.back().fill(-1);
            }
            u = ch[u][x];
        }
        endNode[p] = u;
    }
    int m = ch.size();
    vector<int> fail(m, 0), order;
    queue<int> q;
    q.push(0);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        order.push_back(u);
        for (int x = 0; x < 26; x++) {
            int v = ch[u][x];
            if (v == -1) continue;
            if (u != 0) {
                int f = fail[u];
                while (f != 0 && ch[f][x] == -1) f = fail[f];
                fail[v] = ch[f][x] != -1 ? ch[f][x] : 0;   // @lien-ket
            }
            q.push(v);
        }
    }
    string t;
    cin >> t;
    vector<int> cnt(m, 0);
    int cur = 0;
    for (char c : t) {
        int x = c - 'a';
        while (cur != 0 && ch[cur][x] == -1) cur = fail[cur];  // @lui
        if (ch[cur][x] != -1) cur = ch[cur][x];
        cnt[cur]++;                                            // @di
    }
    for (int i = m - 1; i > 0; i--) {
        int u = order[i];
        cnt[fail[u]] += cnt[u];                                // @don
    }
    for (int p = 0; p < k; p++) cout << cnt[endNode[p]] << '\n';   // @in
    return 0;
}
