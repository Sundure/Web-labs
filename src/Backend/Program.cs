using Microsoft.AspNetCore.Mvc;

WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader());
});

List<Sneaker> sneakers = [
    new Sneaker
    {
        ID = 0,
        Name = "Nike Air Max 90",
        Brand = "Nike",
        Color = "Білий",
        Size = "42",
        Price = 130,
        Image = "sneakers1.jpg",
        Description = "Класичні бігові кросівки з видимою подушкою Air для максимальної амортизації та комфорту на кожен день."
    },
    new Sneaker
    {
        ID = 1,
        Name = "Adidas Ultraboost",
        Brand = "Adidas",
        Color = "Чорний",
        Size = "43",
        Price = 150,
        Image = "sneakers2.jpg",
        Description = "Високотехнологічні кросівки з підошвою Boost, що повертає енергію при кожному кроці, та дихаючим верхом Primeknit."
    },
    new Sneaker
    {
        ID = 2,
        Name = "Puma RS-X",
        Brand = "Puma",
        Color = "Червоний",
        Size = "41",
        Price = 90,
        Image = "sneakers3.jpg",
        Description = "Масивний ретро-силует з технологією Running System для м’якої ходи та виразного вуличного стилю."
    },
    new Sneaker
    {
        ID = 3,
        Name = "New Balance 574",
        Brand = "New Balance",
        Color = "Сірий",
        Size = "44",
        Price = 110,
        Image = "sneakers4.jpg",
        Description = "Легендарна модель із замші та сітки з технологією ENCAP для стабільності та довговічності."
    },
];

int newItemID = sneakers.Count;

WebApplication app = builder.Build();
app.UseCors();
app.UseStaticFiles();

app.MapGet("/items", GetAll);
app.MapGet("/items/{id}", GetByID);
app.MapPost("/items", Create);
app.MapPut("/items/{id}", Update);
app.MapDelete("/items/{id}", Delete);

app.Run();

IResult GetAll(
    [FromQuery] string? brand,
    [FromQuery] string? color,
    [FromQuery] string? sort,
    [FromQuery] string? search)
{
    IEnumerable<Sneaker> query = sneakers;

    if (!string.IsNullOrWhiteSpace(brand) && !brand.Equals("ALL", StringComparison.OrdinalIgnoreCase))
    {
        query = query.Where(s => s.Brand.Equals(brand.Trim(), StringComparison.OrdinalIgnoreCase));
    }

    if (!string.IsNullOrWhiteSpace(color) && !color.Equals("ALL", StringComparison.OrdinalIgnoreCase))
    {
        query = query.Where(s => s.Color.Equals(color.Trim(), StringComparison.OrdinalIgnoreCase));
    }

    if (!string.IsNullOrWhiteSpace(search))
    {
        string q = search.Trim();
        query = query.Where(s =>
            s.Name.Contains(q, StringComparison.OrdinalIgnoreCase) ||
            s.Brand.Contains(q, StringComparison.OrdinalIgnoreCase) ||
            s.Color.Contains(q, StringComparison.OrdinalIgnoreCase) ||
            s.Description.Contains(q, StringComparison.OrdinalIgnoreCase));
    }

    if (!string.IsNullOrWhiteSpace(sort))
    {
        if (sort.Equals("ASC", StringComparison.OrdinalIgnoreCase))
        {
            query = query.OrderBy(s => s.Price);
        }
        else if (sort.Equals("DESC", StringComparison.OrdinalIgnoreCase))
        {
            query = query.OrderByDescending(s => s.Price);
        }
    }

    return Results.Ok(query.ToList());
}

IResult GetByID(int id)
{
    Sneaker? item = sneakers.FirstOrDefault(element => element.ID == id);
    if (item == null) return Results.NotFound();

    return Results.Ok(item);
}

IResult Create(Sneaker newItem)
{
    if (string.IsNullOrWhiteSpace(newItem.Name) || newItem.Name.Trim().Length < 3)
    {
        return Results.BadRequest(new { message = "Назва кросівок має містити щонайменше 3 символи!" });
    }

    if (newItem.Price <= 0)
    {
        return Results.BadRequest(new { message = "Ціна не може бути нульовою або від'ємною!" });
    }

    newItem.ID = newItemID++;
    newItem.Name = newItem.Name.Trim();
    newItem.Brand = string.IsNullOrWhiteSpace(newItem.Brand) ? "Інший" : newItem.Brand.Trim();
    newItem.Color = string.IsNullOrWhiteSpace(newItem.Color) ? "Різнокольоровий" : newItem.Color.Trim();
    newItem.Size = string.IsNullOrWhiteSpace(newItem.Size) ? "42" : newItem.Size.Trim();
    newItem.Description = string.IsNullOrWhiteSpace(newItem.Description)
        ? "Стильні та зручні кросівки для щоденного використання."
        : newItem.Description.Trim();

    sneakers.Add(newItem);

    return Results.Created($"/items/{newItem.ID}", newItem);
}

IResult Update(int id, Sneaker updatedItem)
{
    Sneaker? item = sneakers.FirstOrDefault(element => element.ID == id);
    if (item == null) return Results.NotFound();

    item.Name = updatedItem.Name;
    item.Brand = updatedItem.Brand;
    item.Color = updatedItem.Color;
    item.Size = updatedItem.Size;
    item.Price = updatedItem.Price;
    item.Image = updatedItem.Image;
    item.Description = updatedItem.Description;

    return Results.Ok(item);
}

IResult Delete(int id)
{
    Sneaker? item = sneakers.FirstOrDefault(element => element.ID == id);
    if (item == null) return Results.NotFound();

    sneakers.Remove(item);
    return Results.Ok();
}
